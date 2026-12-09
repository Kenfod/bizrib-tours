import styled from "styled-components";
import BookingDataBox from "../../features/bookings/BookingDataBox";

import Row from "../../ui/Row";
import Heading from "../../ui/Heading";
import ButtonGroup from "../../ui/ButtonGroup";
import Button from "../../ui/Button";
import ButtonText from "../../ui/ButtonText";
import Spinner from "../../ui/Spinner";

import { useMoveBack } from "../../hooks/useMoveBack";
import { useBooking } from "../bookings/useBooking";
import { useEffect, useState } from "react";
import Checkbox from "../../ui/Checkbox";
import { formatCurrency } from "../../utils/helpers";
import { useCheckin } from "./useCheckin";
import { useSettings } from "../settings/useSettings";

const Box = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  padding: 2.4rem 4rem;
`;

function CheckinBooking() {
  const [confirmPaid, setConfirmPaid] = useState(false);
  const [addSgr, setAddSgr] = useState(false);
  const { booking, isLoading } = useBooking();
  const { settings, isLoading: isLoadingsettings } = useSettings();

  useEffect(() => setConfirmPaid(booking?.isPaid ?? false), [booking]);

  const moveBack = useMoveBack();
  const { checkin, isCheckingIn } = useCheckin();

  if (isLoading || isLoadingsettings) return <Spinner />;

  const { id: bookingId, guests, totalPrice, numGuests, useSgr } = booking;

  const optionalSgrPrice = settings.sgrPrice * numGuests;

  function handleCheckin() {
    if (!confirmPaid) return;

    if (addSgr) {
      checkin({
        bookingId,
        sgr: {
          useSgr: true,
          extrasPrice: optionalSgrPrice,
          totalPrice: totalPrice + optionalSgrPrice,
        },
      });
    } else {
      checkin({ bookingId, sgr: {} });
    }
  }

  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">Confirm booking #{bookingId}</Heading>
        <ButtonText onClick={moveBack}>&larr; Back</ButtonText>
      </Row>

      <BookingDataBox booking={booking} />

      {!useSgr && (
        <Box>
          <Checkbox
            checked={addSgr}
            onChange={() => {
              setAddSgr((add) => !add);
              setConfirmPaid(false);
            }}
            id="sgr"
          >
            Do you want to use SGR for {formatCurrency(optionalSgrPrice)}?
          </Checkbox>
        </Box>
      )}

      <Box>
        <Checkbox
          checked={confirmPaid}
          onChange={() => setConfirmPaid((confirm) => !confirm)}
          disabled={confirmPaid || isCheckingIn}
          id="confirm"
        >
          I confirm that {guests.fullName} has paid the total amount of{" "}
          {!addSgr
            ? formatCurrency(totalPrice)
            : `${formatCurrency(totalPrice + optionalSgrPrice)} (${formatCurrency(totalPrice)} + ${formatCurrency(optionalSgrPrice)})`}
        </Checkbox>
      </Box>

      <ButtonGroup>
        <Button onClick={handleCheckin} disabled={!confirmPaid || isCheckingIn}>
          Start Tour booking #{bookingId}
        </Button>
        <Button $variation="secondary" onClick={moveBack}>
          Back
        </Button>
      </ButtonGroup>
    </>
  );
}

export default CheckinBooking;
