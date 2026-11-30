import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteTour as deleteTourApi } from "../../services/apiTours";

export function useDeleteTour() {
  const queryClient = useQueryClient();

  const { isPending: isDeleting, mutate: deleteTour } = useMutation({
    // mutationFn: (id) => deleteTour(id),
    mutationFn: deleteTourApi,
    onSuccess: () => {
      toast.success("Tour trip successfully deleted");

      queryClient.invalidateQueries({
        queryKey: ["tours"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteTour };
}
