import { useQuery } from "@tanstack/react-query"
import { fetchGroceries } from "../../api/products"

export const useProducts = () =>
  useQuery({
    queryKey: ["products", "groceries"],
    queryFn: fetchGroceries,
    staleTime: 5 * 60_000,
  })
