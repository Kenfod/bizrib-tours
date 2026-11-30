import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createEditTour } from "../../services/apiTours";

export function useCreateTour() {
  const queryClient = useQueryClient();

  const { mutate: createTour, isPending: isCreating } = useMutation({
    mutationFn: createEditTour,
    onSuccess: () => {
      toast.success("New Tour Route successfully created");
      queryClient.invalidateQueries({ queryKey: ["tours"] });
      // reset();
    },
    onError: (err) => toast.error(err.message),
  });

  return { isCreating, createTour };
}
