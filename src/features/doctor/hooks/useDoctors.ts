import { useQuery } from "@tanstack/react-query";
import { getDoctors } from "../api/doctorApi";
export const useDoctors = () =>
  useQuery({ queryKey: ["doctors"], queryFn: getDoctors });
