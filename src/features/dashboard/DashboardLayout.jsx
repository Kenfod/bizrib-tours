import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import Spinner from "../../ui/Spinner";
import { useRecentVisits } from "./useRecentVisits";
import Stats from "./Stats";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

function DashboardLayout() {
  const { bookings, isLoading: isLoading1 } = useRecentBookings();
  const {
    visits,
    confirmedVisits,
    isLoading: isLoading2,
    numDays,
  } = useRecentVisits();

  if (isLoading1 || isLoading2) return <Spinner />;

  console.log(bookings);

  return (
    <StyledDashboardLayout>
      <Stats
        bookings={bookings}
        confirmedVisits={confirmedVisits}
        numDays={numDays}
      />
      <div>Today&apos;s Schedule</div>
      <div>Tour Durations Chart</div>
      <div>Sales Chart</div>
    </StyledDashboardLayout>
  );
}

export default DashboardLayout;
