import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "@/layouts/AuthLayout";

import {
  Button,
  Input,
  Heading,
  Text,
} from "@/components/common";

import { useLogin } from "@/hooks/useLogin";
import { useAuthStore } from "@/store/authStore";

function LoginPage() {
  const navigate = useNavigate();

  const setAuth = useAuthStore(
    (state) => state.setAuth
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { mutate, isPending } = useLogin();

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: (response) => {
        const data = response.data;
        console.log("Token Di dapat:", data.access_token)
        setAuth({
          user: data.user,
          token: data.access_token,
        });

        navigate("/properties");
      },

      onError: (error) => {
        toast.error(
          error?.response?.data?.message ||
            "Login failed"
        );
      },
    });
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <Heading>
            Welcome Back
          </Heading>

          <Text className="mt-2">
            Login to continue
          </Text>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <Input
            label="Email"
            type="email"
            placeholder="Input your email"
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required",
            })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Input your password"
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",
            })}
          />

          <Button
            type="submit"
            fullWidth
            disabled={isPending}
          >
            {isPending
              ? "Loading..."
              : "Login"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Text>
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-blue-600"
            >
              Register
            </Link>
          </Text>
        </div>
      </div>
    </AuthLayout>
  );
}

export default LoginPage;