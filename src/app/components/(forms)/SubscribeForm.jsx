"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  startTransition,
} from "react";
import {postSubscribe} from "@/app/actions/actions";

import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {
  SubscribeSchema,
  initialSubscribe,
} from "@/app/components/(forms)/schema/subscribeSchema";

import BorderBlockBtn from "@/app/components/(knapper)/BorderBlockBtn";
import Title from "@/app/components/(alle_sider)/Title";

const SubscribeForm = () => {
  // Server-actionens state

  const [state, subscriptionAction, isPending] = useActionState(postSubscribe, {
    success: null,
    message: "",
    fieldErrors: {},
  });

  // Formular og validering med RHF

  const {
    register,
    handleSubmit,
    reset,
    clearErrors,
    getValues,
    formState: {errors},
  } = useForm({
    resolver: zodResolver(SubscribeSchema),
    defaultValues: initialSubscribe,
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  function onSubmit({email}) {
    clearErrors("email");

    const formData = new FormData();
    formData.set("email", email);

    startTransition(() => {
      subscriptionAction(formData);
    });
  }

  // Notifikation key til succes/fejl-meddelelser

  const [notificationKey, setNotificationKey] = useState(0);

  const formRef = useRef(null);

  useEffect(() => {
    if (state.success === null) return;

    setNotificationKey((previous) => previous + 1);

    if (state.success) {
      reset(initialSubscribe);
      formRef.current?.reset();
    }
  }, [state, reset]);

  const emailError = errors.email?.message;

  return (
    <section className="py-(--big-block-space) flex flex-col gap-4">
      <Title overskrift="want the latest night club news?" />
      <p className="font-medium text-center">
        Subscribe to our newsletter and never miss an{" "}
        <span className="text-(--accent1)">event</span>
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit(onSubmit)}
        className="flex items-end justify-center mt-4"
      >
        <label className="flex flex-col gap-3" htmlFor="email">
          <p className="sr-only">Your email address</p>
          <div className="flex flex-col md:flex-row gap-3 w-full">
            <input
              {...register("email", {
                onChange: () => clearErrors("email"),
              })}
              className="border-2 md:border-b-2 md:border-x-0 md:border-t-0 border-white p-3 md:px-3 md:py-0 w-full md:min-w-80 focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
              placeholder="Enter Your Email"
              type="email"
              autoComplete="off"
              id="email"
            />
            <BorderBlockBtn
              buttontxt={isPending ? "Sending..." : "Subscribe"}
              type="submit"
              disabled={isPending}
              className="w-full md:w-fit self-end"
            />
          </div>

          {emailError && (
            <p
              role="alert"
              className="timedMessageBox mt-2 rounded p-3 w-full md:max-w-2/3 flex mx-auto justify-center items-center text-center bg-red-400 text-foreground"
            >
              {emailError}
            </p>
          )}
        </label>
      </form>

      {!isPending && state.message && (
        <p
          key={notificationKey}
          role={state.success ? "status" : "alert"}
          className={`timedMessageBox mt-2 rounded p-3 w-full md:max-w-2/3 flex mx-auto justify-center items-center ${
            state.success
              ? "text-center bg-green-500 text-foreground"
              : "text-center bg-red-400 text-foreground"
          }`}
        >
          {state.message}
        </p>
      )}
    </section>
  );
};

export default SubscribeForm;
