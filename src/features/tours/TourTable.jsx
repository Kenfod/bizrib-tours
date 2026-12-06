import Spinner from "../../ui/Spinner";
import TourRow from "./TourRow";
import { useTours } from "./useTours";
import Table from "../../ui/Table";
import Menus from "../../ui/Menus";
import { useSearchParams } from "react-router-dom";
import Empty from "../../ui/Empty";

function TourTable() {
  const { isLoading, tours } = useTours();
  const [searchParams] = useSearchParams();

  if (isLoading) return <Spinner />;
  if (!tours.length) return <Empty resourceName="tours" />;

  // 1) FILTER
  const filterValue = searchParams.get("discount") || "all";

  let filteredTours;
  if (filterValue === "all") filteredTours = tours;
  if (filterValue === "no-discount")
    filteredTours = tours.filter((tour) => tour.discount === 0);
  if (filterValue === "with-discount")
    filteredTours = tours.filter((tour) => tour.discount > 0);

  //2) SORT
  const sortBy = searchParams.get("sortBy") || "name-asc";
  const [field, direction] = sortBy.split("-");
  const modifier = direction === "asc" ? 1 : -1;
  const sortedTours = [...filteredTours].sort((a, b) =>
    typeof a[field] === "string"
      ? a[field].localeCompare(b[field]) * modifier
      : (a[field] - b[field]) * modifier,
  );

  // const sortBy = searchParams.get("sortBy") || "startDate-asc";
  // const [field, direction] = sortBy.split("-");
  // const modifier = direction === "asc" ? 1 : -1;
  // const sortedTours = filteredTours.sort(
  //   (a, b) => (a[field] - b[field]) * modifier,
  // );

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
          // data={filteredTours}
          data={sortedTours}
          render={(tour) => <TourRow tour={tour} key={tour.id} />}
        />
      </Table>
    </Menus>
  );
}

export default TourTable;
