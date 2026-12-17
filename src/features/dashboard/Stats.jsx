import {
  HiOutlineBanknotes,
  HiOutlineCalendarDateRange,
  // HiOutlineChartBar,
  HiOutlineClipboardDocumentList,
  HiOutlineCurrencyDollar,
} from "react-icons/hi2";
import Stat from "./Stat";
import { formatCurrency } from "../../utils/helpers";

function Stats({ bookings, onTourVisits }) {
  // 1. Number of bookings
  const numBookings = bookings.length;

  // 2. Total sales
  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);

  // 3. On Tour
  const onTour = onTourVisits.length;

  // 4.Unpaid tours balance (revenue still due on arrival)
  const unpaidBalance = bookings
    .filter((booking) => !booking.isPaid)
    .reduce((acc, cur) => acc + cur.totalPrice, 0);

  return (
    <>
      <Stat
        title="Bookings"
        color="blue"
        icon={<HiOutlineClipboardDocumentList />}
        value={numBookings}
      />
      <Stat
        title="Sales"
        color="green"
        icon={<HiOutlineBanknotes />}
        value={formatCurrency(sales)}
      />
      <Stat
        title="On Tour"
        color="yellow"
        icon={<HiOutlineCalendarDateRange />}
        value={onTour}
      />
      <Stat
        title="Unpaid Tours"
        color="red"
        icon={<HiOutlineCurrencyDollar />}
        // icon={<HiOutlineChartBar />}
        value={formatCurrency(unpaidBalance)}
      />
    </>
  );
}

export default Stats;
