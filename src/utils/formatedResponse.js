import { toast } from "react-toastify";

export const handleResponse = async (promise, successMsg) => {
  try {
    const res = await promise.unwrap();
    if (res?.success) {
      toast.success(successMsg || res?.message || "Success!");
      return res;
    }
  } catch (error) {
    const errorMsg = error?.data?.message || "Something went wrong!";
    toast.error(errorMsg);
    throw error;
  }
};