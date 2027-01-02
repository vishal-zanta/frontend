import { useQuery } from "@tanstack/react-query";
import { getConfig } from "@/api/global.api";

export const useGetConfig = (keys = [], enabled = true) => {
  return useQuery({
    queryKey: ["config", ...keys],
    queryFn: () => getConfig(),
    enabled,
  });
};
