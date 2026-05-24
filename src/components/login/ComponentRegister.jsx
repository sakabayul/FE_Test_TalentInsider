import { FcGoogle } from 'react-icons/fc'
import { useForm } from 'react-hook-form'
import toast from "react-hot-toast";

import {
  Button,
  Text,
  Input
} from "@/components/common";
import AuthLayout from "@/layouts/AuthLayout";
import { useRegister } from "@/hooks/useRegister";

export default function ComponentRegister({
  onRegisterSuccess,
  onSwitchToLogin,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid  },
  } = useForm({
    mode: 'onChange',
  })

  const { mutate, isPending } = useRegister()

  const onSubmit = async (data) => {
    mutate(data, {
      onSuccess: () => {
        onRegisterSuccess?.(data)

        setTimeout(() => {
          window.location.reload();
        }, 1000);
      },

      onError: (error) => {
        console.log(
          error.response.data
        );
        toast.error(
          error?.response?.data?.message ||
            "Register failed"
        );
      },
    });
  }

  return (
    <AuthLayout>
      {/* CONTENT */}
      <main className="flex-1 flex items-center justify-center px-4 pb-10">
        <div className="w-full max-w-5xl bg-[#f5f5f5] rounded-md shadow-sm py-14 px-10">
          <div className="max-w-4xl mx-auto">
            {/* TITLE */}
            <h2 className="text-3xl font-bold text-center mb-12">
              Sign Up
            </h2>

            {/* FORM */}
            <form
              onSubmit={handleSubmit(onSubmit)}
            >
              {/* GRID */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative">
                {/* DIVIDER */}
                <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-px h-full bg-gray-400" />

                {/* LEFT */}
                <div className="space-y-8">
                  {/* EMAIL */}
                  <Input
                    label="E-mail"
                    placeholder="Enter Your Email"
                    error={
                      errors.email?.message
                    }
                    {...register("email", {
                      required:
                        "First name is required",
                    })}
                  />

                  {/* PASSWORD */}
                  <Input
                    label="Set Password"
                    type="password"
                    placeholder="Enter Password"
                    error={
                      errors.password?.message
                    }
                    {...register("password", {
                      required:
                        "Password is required",
                      minLength: {
                          value: 6,
                          message:
                            'Minimal 6 karakter'
                      }
                    })}
                  />

                  {/* PHONE */}
                  <Input
                    label="Phone Number"
                    type="number"
                    placeholder="Enter Phone Number"
                    error={
                      errors.phone?.message
                    }
                    {...register("phone", {
                      required:
                        "Phone number is required",
                    })}
                  />
                </div>

                {/* RIGHT */}
                <div className="space-y-8">
                  {/* FIRST NAME */}
                  <Input
                    label="First Name"
                    placeholder="Enter First Name"
                    error={
                      errors.firstName?.message
                    }
                    {...register("first_name", {
                      required:
                        "First name is required",
                    })}
                  />

                  {/* LAST NAME */}
                  <Input
                    label="Last Name"
                    placeholder="Enter Last Name"
                    error={
                      errors.lastName?.message
                    }
                    {...register("last_name", {
                      required:
                        "Last name is required",
                    })}
                  />
                </div>
              </div>

              {/* BUTTON */}
              <div className="max-w-md mx-auto mt-8">
                <Button
                  variant = "primary"
                  type="submit"
                  fullWidth
                  disabled={ !isValid || isPending }
                  className="h-13 text-xl mb-3"
                >
                  {isPending
                    ? "Loading..."
                    : "Register"}
                </Button>

                {/* LOGIN LINK */}
                <Text>
                  Already Have An Account?{' '}
                  <button
                    type="button"
                    onClick={onSwitchToLogin}
                    className="font-semibold text-black cursor-pointer"
                  >
                    Log In
                  </button>
                </Text>

                {/* DIVIDER */}
                <div className="flex items-center gap-4 my-3">
                  <div className="flex-1 h-px bg-gray-400" />
                  <span className="text-gray-600 text-lg">
                    Or
                  </span>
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

                  Sign up with Google
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </AuthLayout>
  )
}