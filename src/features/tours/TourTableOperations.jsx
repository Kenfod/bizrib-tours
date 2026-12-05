import TableOperations from "../../ui/TableOperations";
import Filter from "../../ui/Filter";
import SortBy from "../../ui/SortBy";

function TourTableOperations() {
  return (
    <div>
      <TableOperations>
        <Filter
          filteredField="discount"
          options={[
            { value: "all", label: "All" },
            { value: "no-discount", label: "No discount" },
            { value: "with-discount", label: "With discount" },
          ]}
        />

        <SortBy
          options={[
            { value: "name-asc", label: "Sort by Name (Ascending)" },
            { value: "name-desc", label: "Sort by Name (Descending)" },
            { value: "regularPrice-asc", label: "Sort by Price (least top)" },
            {
              value: "regularPrice-desc",
              label: "Sort by Price (highest top)",
            },
            { value: "maxCapacity-asc", label: "Sort by Capacity (least top)" },
            {
              value: "maxCapacity-desc",
              label: "Sort by Capacity (highest top)",
            },
          ]}
        />
      </TableOperations>
    </div>
  );
}

export default TourTableOperations;
