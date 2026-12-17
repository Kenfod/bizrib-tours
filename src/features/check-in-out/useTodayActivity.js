import { useQuery } from "@tanstack/react-query";
import { getVisitsTodayActivity } from "../../services/apiBookings";

export function useTodayActivity() {
  const { isLoading, data: activities } = useQuery({
    queryFn: getVisitsTodayActivity,
    queryKey: ["today-activity"],
  });

  return { activities, isLoading };
}
