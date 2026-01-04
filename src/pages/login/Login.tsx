import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { Form } from "./styles";
import { useAuth } from "../../context/authContext/AuthContext";
import { Input } from "../../components/input/Input";
import { Button } from "../../components/button/Button";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(3, "Mínimo 3 caracteres"),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const { login, user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  // Redireciona quando o usuário for definido após login bem-sucedido
  useEffect(() => {
    if (loginSuccess && user) {
      console.log('🧭 [Login] Usuário definido, redirecionando:', user);
      if (user.role === 'psychologist') {
        console.log('🧭 [Login] Redirecionando para /psicologa');
        navigate("/psicologa");
      } else {
        console.log('🧭 [Login] Redirecionando para /cliente');
        navigate("/cliente");
      }
      setLoginSuccess(false);
    }
  }, [user, loginSuccess, navigate]);

  const onSubmit = async (data: FormData) => {
    if (isSubmitting) return;
    
    console.log('📝 [Login] Submetendo formulário:', { email: data.email });
    try {
      setIsSubmitting(true);
      const success = await login(data.email, data.password);
      console.log('✅ [Login] Resultado do login:', success);
      console.log('👤 [Login] Usuário atual após login:', user);
      
      if (success) {
        setLoginSuccess(true);
      }
      // Se não teve sucesso, o AuthContext já mostra o alert
    } catch (error) {
      console.error("❌ [Login] Erro no login:", error);
      alert("Erro ao fazer login. Tente novamente.");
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
        {isSubmitting ? "Entrando..." : "Entrar"}
      </Button>
      <p style={{ marginTop: "16px", fontSize: "0.9rem" }}>
        Cliente: <code>cliente@teste.com / 123</code>
        <br />
        Psicóloga: <code>vitoria@psico.com / vitoria123</code>
      </p>
    </Form>
  );
}
