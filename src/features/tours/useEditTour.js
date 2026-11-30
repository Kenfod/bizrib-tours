import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditTour } from "../../services/apiTours";
import toast from "react-hot-toast";

export function useEditTour() {
  const queryClient = useQueryClient();

  const { mutate: editTour, isPending: isEditing } = useMutation({
    mutationFn: ({ newTourData, id }) => createEditTour(newTourData, id),
    onSuccess: () => {
      toast.success("New Tour Route successfully edited");
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isEditing, editTour };
}
