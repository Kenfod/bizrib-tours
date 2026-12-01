import { useState } from "react";
import Button from "../../ui/Button";
import CreateTourForm from "./CreateTourForm";
import Modal from "../../ui/Modal";

function AddTour() {
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <div>
      <Button onClick={() => setIsOpenModal((show) => !show)}>
        Add New Tour
      </Button>
      {isOpenModal && (
        <Modal onClose={() => setIsOpenModal(false)}>
          <CreateTourForm onCloseModal={() => setIsOpenModal(false)} />
        </Modal>
      )}
    </div>
  );
}
export default AddTour;
