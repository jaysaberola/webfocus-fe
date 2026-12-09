import { postMultipartAuth } from "@/lib/apiMultipart";
import { axiosInstance } from "@/services/axios";

/* =======================
   Types
======================= */
export interface User {
  id: number;
  fname: string;
  lname: string;
  email: string;
  avatar?: string;
  avatar_url?: string | null;
  role?: string;
  role_description?: string;
  user_type?: string;
  is_admin?: boolean | number;
  isAdmin?: boolean | number;
  permissions?: string[];
  roles?: Array<string | { name?: string; role?: string }>;
}

/* =======================
   Service
======================= */
export const accountService = {
  /* 🔹 Get current user */
  async getCurrentUser(opts?: { noCache?: boolean }): Promise<User> {
    const suffix = opts?.noCache ? `?_${Date.now()}` : "";
    const { data } = await axiosInstance.get(`/user${suffix}`);
    return data;
  },

  /* 🔹 Update personal profile */
  async updateProfile(payload: {
    fname: string;
    lname: string;
    avatar?: File | null;
  }) {
    const formData = new FormData();
    formData.append("fname", payload.fname);
    formData.append("lname", payload.lname);

    const hasAvatar = Boolean(payload.avatar);
    if (payload.avatar) {
      formData.append("avatar", payload.avatar, payload.avatar.name || "avatar.jpg");
    }

    if (hasAvatar) {
      return postMultipartAuth<{ message: string; user: User }>("/user/profile", formData);
    }

    const { data } = await axiosInstance.post("/user/profile", formData);
    return data as { message: string; user: User };
  },

  /* 🔹 Update email */
  async updateEmail(email: string) {
    const { data } = await axiosInstance.put("/user/email", { email });
    return data;
  },

  /* 🔹 Update password */
  async updatePassword(payload: {
    current_password: string;
    password: string;
    password_confirmation: string;
  }) {
    const { data } = await axiosInstance.put("/user/password", payload);
    return data;
  },
};
