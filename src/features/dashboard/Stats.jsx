import {
  HiOutlineBanknotes,
  HiOutlineCalendarDateRange,
  HiOutlineChartBar,
  HiOutlineClipboardDocumentList,
} from "react-icons/hi2";
import Stat from "./Stat";
import { formatCurrency } from "../../utils/helpers";

function Stats({ bookings, confirmedVisits, onTourVisits, numDays }) {
  // 1. Number of bookings
  const numBookings = bookings.length;

  // 2. Total sales
  const sales = bookings.reduce((acc, cur) => acc + cur.totalPrice, 0);

  // 3. On Tour
  const onTour = onTourVisits.length;

  // 4.Tour utilization = total booked tour days / all available tour days
  const utilization = onTour / numDays;
  // confirmedVisits.length.reduce((acc, cur) => acc + cur.numDays, 0) / numDays;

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
        title="Tour Utilization"
        color="red"
        icon={<HiOutlineChartBar />}
        value={Math.round(utilization * 100) + "%"}
      />
    </>
  );
}

export default Stats;
