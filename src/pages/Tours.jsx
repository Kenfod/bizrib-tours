import TourTable from "../features/tours/TourTable";
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import AddTour from "../features/tours/AddTour";

function Tours() {
  return (
    <>
      <Row type="horizontal">
        <Heading as="h1">All Tour Routes</Heading>
        <p>Filter / Sort</p>
      </Row>

      <Row>
        <TourTable />
        <AddTour />
      </Row>
    </>
  );
}

export default Tours;
