import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Form } from "./styles";
import { useAuth } from "../../context/authContext/AuthContext";
import { Input } from "../../components/input/Input";
import { Button } from "../../components/button/Button";
import { showAlert } from "../../utils/sweetAlert";
import { LoadingSpinner } from "../../components/loading/LoadingSpinner";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(3, "Mínimo 3 caracteres"),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const { login, user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Redireciona se o usuário já estiver logado ou após login
  useEffect(() => {
    if (!isLoading && user) {
      console.log("🧭 [Login] Usuário autenticado com sucesso!, redirecionando:", user);
      navigate("/dashboard");
    }
  }, [user, isLoading, navigate]);

  const onSubmit = async (data: FormData) => {
    if (isSubmitting) return;

    console.log("📝 [Login] Submetendo formulário:", { email: data.email });
    try {
      setIsSubmitting(true);
      const success = await login(data.email, data.password);
      console.log("✅ [Login] Resultado do login:", success);
      console.log("👤 [Login] Usuário atual após login:", user);

      // Se sucesso, o useEffect vai lidar com o redirecionamento quando o user mudar
    } catch (error) {
      console.error("❌ [Login] Erro no login:", error);
      showAlert.error("Erro ao fazer login", "Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <h2>Área Restrita</h2>
      <Input
        {...register("email")}
        placeholder="E-mail"
        style={{ margin: "16px 0" }}
      />
      {errors.email && (
        <p style={{ color: "red", fontSize: "0.9rem" }}>
          {errors.email.message}
        </p>
      )}
      <Input
        {...register("password")}
        type="password"
        placeholder="Senha"
        style={{ margin: "16px 0" }}
      />
      {errors.password && (
        <p style={{ color: "red", fontSize: "0.9rem" }}>
          {errors.password.message}
        </p>
      )}
      <Button type="submit" fullWidth disabled={isSubmitting}>
        {isSubmitting ? <LoadingSpinner size="20px" color="white" /> : "Entrar"}
      </Button>
      <p style={{ marginTop: "16px", fontSize: "0.9rem" }}>
        Cliente: <code>cliente@teste.com / 123</code>
        <br />
        Psicóloga: <code>vitoria@psico.com / vitoria123</code>
      </p>
    </Form>
  );
}
