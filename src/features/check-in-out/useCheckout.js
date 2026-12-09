import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";

export function useCheckout() {
  const queryClient = useQueryClient();

  const { mutate: checkout, isPending: isCheckingOut } = useMutation({
    mutationFn: (bookingId) =>
      updateBooking(bookingId, {
        status: "completed",
      }),

    onSuccess: (data) => {
      toast.success(`Booking #${data.id} successfully completed Tour Trip`);
      queryClient.invalidateQueries({ active: true });
    },

    onError: () =>
      toast.error("There was an error while completing the Tour Trip details!"),
  });

  return { checkout, isCheckingOut };
}
