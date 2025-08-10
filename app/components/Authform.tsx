"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form" // ✅ Added back
import FormField from "./Formfield"
import { toast } from 'sonner'
import { useRouter } from "next/navigation"

type FormType = "sign-in" | "sign-up"

const authformschema = (type: FormType) =>
  z.object({
    name: type === 'sign-up' ? z.string().min(3) : z.string().optional(),
    email: z.string().email(),
    password: z.string().min(3),
  })

type AuthFormValues = z.infer<ReturnType<typeof authformschema>>

const Authform = ({ type }: { type: FormType }) => {
  const router = useRouter()
  const formSchema = authformschema(type)

  const form = useForm<AuthFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })

  const onSubmit = (values: AuthFormValues) => {
    if (type === 'sign-up') {
      toast.success("Account created successfully. Please sign in.")
      router.push('/sign-in')
    } else {
      toast.success("Signed in successfully.")
      router.push('/')
    }
  }

  const isSignIn = type === "sign-in"

  return (
    <div className="card-border lg:min-w-[566px]">
      <div className="flex flex-col gap-6 card py-14 px-10">
        <div className="flex flex-row gap-2 justify-center">
          <Image src="/logo.svg" alt="logo" width={38} height={32} />
          <h2 className="text-primary-100">Prepwise</h2>
        </div>

        <h3>Practice job interview with AI</h3>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-6 mt-4 form">
            {!isSignIn && (
              <FormField<AuthFormValues>
                control={form.control}
                name="name"
                label="Name"
                placeholder="Your Name"
              />
            )}
            <FormField<AuthFormValues>
              control={form.control}
              name="email"
              label="Email"
              placeholder="Your Email"
              type="email"
            />
            <FormField<AuthFormValues>
              control={form.control}
              name="password"
              label="Password"
              placeholder="Your Password"
              type="password"
            />
            <Button className="btn" type="submit">
              {isSignIn ? "Sign-in" : "Create an account"}
            </Button>

            <p className="text-center">
              {isSignIn ? "No account yet?" : "Already have an account?"}
              <Link
                href={!isSignIn ? "/sign-in" : "/sign-up"}
                className="font-bold text-user-primary ml-1"
              >
                {!isSignIn ? "Sign-in" : "Sign-up"}
              </Link>
            </p>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default Authform
