import Button from "../../ui/Button";
import CreateTourForm from "./CreateTourForm";
import Modal from "../../ui/Modal";
import TourTable from "./TourTable";

function AddTour() {
  return (
    <Modal>
      <Modal.Open opens="tour-form">
        <Button>Add New Tour</Button>
      </Modal.Open>
      <Modal.Window name="tour-form">
        <CreateTourForm />
      </Modal.Window>

      <Modal.Open opens="table">
        <Button>Show Table</Button>
      </Modal.Open>
      <Modal.Window name="table">
        <TourTable />
      </Modal.Window>
    </Modal>
  );
}

// function AddTour() {
//   const [isOpenModal, setIsOpenModal] = useState(false);
//   return (
//     <div>
//       <Button onClick={() => setIsOpenModal((show) => !show)}>
//         Add New Tour
//       </Button>
//       {isOpenModal && (
//         <Modal onClose={() => setIsOpenModal(false)}>
//           <CreateTourForm onCloseModal={() => setIsOpenModal(false)} />
//         </Modal>
//       )}
//     </div>
//   );
// }
export default AddTour;
