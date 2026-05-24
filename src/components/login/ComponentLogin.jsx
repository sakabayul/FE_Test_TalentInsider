import { FcGoogle } from 'react-icons/fc'
import { useForm } from 'react-hook-form'
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  Button,
  Text,
  Input
} from "@/components/common";
import AuthLayout from "@/layouts/AuthLayout";
import { useLogin } from "@/hooks/useLogin";

export default function ComponentLogin({ onSwitchToRegister, onLoginSuccess }) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm()

  const { mutate, isPending } = useLogin();

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: (response) => {
        const data = response.data;
        
        onLoginSuccess?.(data);

        navigate("/properties");
      },

      onError: (error) => {
        toast.error(
          error?.response?.data?.message ||
            "Login failed"
        );
      },
    });
  }

  return (
    <AuthLayout>
      {/* CONTENT */}
      <main className="flex-1 flex items-center justify-center px-4 pb-10">
        <div className="w-full max-w-5xl bg-[#f5f5f5] rounded-md shadow-sm py-20">
          <div className="max-w-md mx-auto">
            {/* TITLE */}
            <h2 className="text-3xl font-bold text-center mb-5">
              Log In
            </h2>

            {/* FORM */}
            <form
              onSubmit={handleSubmit(onSubmit)}
            >
              {/* EMAIL */}
              <Input
                label="Email"
                type="email"
                placeholder="Enter Your Email"
                error={errors.email?.message}
                {...register("email", {
                  required: "Email is required",
                })}
              />
              
              {/* PASSWORD */}
              <Input
                label="Password"
                type="password"
                placeholder="Enter Password"
                error={errors.password?.message}
                {...register("password", {
                  required: "Password is required",
                })}
              />
              
              {/* BUTTON */}
              <Button
                type="submit"
                fullWidth
                disabled={ !isValid || isPending }
                className="h-13 text-xl mt-5"
              >
                {isPending
                  ? "Loading..."
                  : "Log In"}
              </Button>

              {/* LINKS */}
              <div className="flex items-center justify-between my-3 text-gray-600 text-sm">
                <Text>
                  New to Xplore?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToRegister}
                    className="font-semibold text-black cursor-pointer"
                  >
                    Sign Up
                  </button>
                </Text>

                <button
                  type="button"
                  className="hover:text-black cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>

              {/* DIVIDER */}
              <div className="flex items-center gap-4 my-3">
                <div className="flex-1 h-px bg-gray-400" />
                <span className="text-gray-600">Or</span>
                <div className="flex-1 h-px bg-gray-400" />
              </div>

              
              {/* GOOGLE BUTTON */}
              <Button
                variant = "outline"
                type="button"
                fullWidth
                className="h-13 text-xl mb-3 flex gap-4 items-center justify-center"
              >
                <FcGoogle className="text-xl" />
                Log In with Google
              </Button>
            </form>
          </div>
        </div>
      </main>
    </AuthLayout>
  )
}