import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

import AuthLayout from "@/layouts/AuthLayout";

import {
  Button,
  Input,
  Heading,
  Text,
} from "@/components/common";

import { useRegister } from "@/hooks/useRegister";

function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { mutate, isPending } =
    useRegister();

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: () => {
        navigate("/login");
      },

      onError: (error) => {
        alert(
          error?.response?.data?.message ||
            "Register failed"
        );
      },
    });
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <div className="mb-8 text-center">
          <Heading>
            Create Account
          </Heading>

          <Text className="mt-2">
            Register new account
          </Text>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          <Input
            label="First Name"
            placeholder="First Name"
            error={
              errors.firstName?.message
            }
            {...register("firstName", {
              required:
                "First name is required",
            })}
          />

          <Input
            label="Last Name"
            placeholder="Last Name"
            error={
              errors.lastName?.message
            }
            {...register("lastName", {
              required:
                "Last name is required",
            })}
          />

          <Input
            label="Email"
            type="email"
            placeholder="Email"
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required",
            })}
          />

          <Input
            label="Phone Number"
            placeholder="Phone Number"
            error={
              errors.phoneNumber?.message
            }
            {...register("phoneNumber", {
              required:
                "Phone number is required",
            })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Password"
            error={
              errors.password?.message
            }
            {...register("password", {
              required:
                "Password is required",
            })}
          />

          <Button
            type="submit"
            fullWidth
            disabled={isPending}
          >
            {isPending
              ? "Loading..."
              : "Register"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Text>
            Already have account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600"
            >
              Login
            </Link>
          </Text>
        </div>
      </div>
    </AuthLayout>
  );
}

export default RegisterPage;