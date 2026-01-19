import { registerPost } from "@/services/users";
import { useRouter } from "expo-router";
import { useState } from "react";

export const useRegister = () => {
  const [cc, setCc] = useState("");
  const [name, setName] = useState("");
  const [tel, setTel] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    setLoading(true);
    try {
      const response = await registerPost(cc, name, tel, email, pass);
      setApiResponse(response);
      setLoading(false);
      router.replace("/");
    } catch (error) {
      console.error("Error al registrar:", error);
      setLoading(false);
    }
  };

  return {
    cc,
    setCc,
    name,
    setName,
    tel,
    setTel,
    email,
    setEmail,
    pass,
    setPass,
    apiResponse,
    loading,
    handleRegister,
  };
};
