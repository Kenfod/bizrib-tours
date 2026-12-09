import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBooking } from "../../services/apiBookings";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function useCheckin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: checkin, isPending: isCheckingIn } = useMutation({
    mutationFn: ({ bookingId, sgr }) =>
      updateBooking(bookingId, {
        status: "on-tour",
        isPaid: true,
        ...sgr,
      }),

    onSuccess: (data) => {
      toast.success(`Booking #${data.id} successfully confirmed`);
      queryClient.invalidateQueries({ active: true });
      navigate("/");
    },

    onError: () =>
      toast.error("There was an error while confirming the details!"),
  });

  return { checkin, isCheckingIn };
}
