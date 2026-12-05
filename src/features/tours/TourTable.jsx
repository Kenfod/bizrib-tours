import Spinner from "../../ui/Spinner";
import TourRow from "./TourRow";
import { useTours } from "./useTours";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";

function TourTable() {
  const { isLoading, tours } = useTours();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;

  const filterValue = searchParams.get("discount") || "all";

  let filteredTours;
  if (filterValue === "all") filteredTours = tours;
  if (filterValue === "no-discount")
    filteredTours = tours.filter((tour) => tour.discount === 0);
  if (filterValue === "with-discount")
    filteredTours = tours.filter((tour) => tour.discount > 0);

  return (
    <Menus>
      <Table columns="0.6fr 1.8fr 2.2fr 1fr 1fr 1fr">
        <Table.Header>
          <div></div>
          <div>Tour</div>
          <div>Capacity</div>
          <div>Price</div>
          <div>Discount</div>
          <div></div>
        </Table.Header>

        <Table.Body
          // data={tours}
          data={filteredTours}
          render={(tour) => <TourRow tour={tour} key={tour.id} />}
        />
      </Table>
    </Menus>
  );
}

export default TourTable;
