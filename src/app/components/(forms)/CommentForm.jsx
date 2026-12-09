"use client";

import postComment from "@/app/actions/actions";
import BorderBlockBtn from "@/app/components/(knapper)/BorderBlockBtn";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  startTransition,
} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {
  Comment,
  initialComment,
} from "@/app/components/(forms)/schema/commentSchema";

const CommentForm = ({eventId}) => {
  const [state, postCommentAction, isPending] = useActionState(postComment, {
    success: null,
    message: "",
    fieldErrors: {},
  });

  const [ownerId, setOwnerId] = useState("");

  useEffect(() => {
    let storedOwnerId = localStorage.getItem("comment-owner");

    if (!storedOwnerId) {
      storedOwnerId = crypto.randomUUID();
      localStorage.setItem("comment-owner", storedOwnerId);
    }

    setOwnerId(storedOwnerId);
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: {errors},
  } = useForm({
    resolver: zodResolver(Comment),
    defaultValues: {
      commentname: "",
      commentemail: "",
      commenttext: "",
    },
  });

  function onSubmit(data) {
    const formData = new FormData();

    formData.set("eventId", String(eventId));
    formData.set("ownerId", ownerId);

    for (const [name, value] of Object.entries(data)) {
      formData.set(name, value);
    }

    startTransition(() => {
      postCommentAction(formData);
    });
  }

  function showFieldError(fieldName) {
    const error = errors[fieldName]?.message;

    return error ? (
      <p
        role="alert"
        className="rounded-b p-2 w-full
         flex mx-auto justify-center items-center text-center
        bg-red-400 text-foreground"
      >
        {error}
      </p>
    ) : null;
  }

  const [formKey, setFormKey] = useState(0);
  const [notificationKey, setNotificationKey] = useState(0);

  useEffect(() => {
    if (state.success === null) return;

    setNotificationKey((previous) => previous + 1);

    if (state.success) {
      reset();
      setFormKey((previous) => previous + 1);
    }
  }, [state]);

  return (
    <section className="full-bleed pb-(--big-block-space)">
      <h1 className="text-3xl pb-6">LEAVE A COMMENT</h1>

      <form
        key={`form-${formKey}`}
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-5 text-black"
      >
        <input type="hidden" name="eventId" value={eventId} />
        <input type="hidden" name="ownerId" value={ownerId} />

        <div className="flex flex-col md:flex-row gap-4">
          <label className="flex flex-col gap-1 w-full">
            <p className="sr-only">Your name</p>
            <input
              {...register("commentname")}
              type="text"
              placeholder="Your name"
              className="border-2 border-foreground p-2 text-foreground focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
              maxLength={100}
            />
            {showFieldError("commentname")}
          </label>

          <label className="flex flex-col gap-1 w-full">
            <p className="sr-only">Your email</p>
            <input
              {...register("commentemail")}
              type="email"
              placeholder="Your Email"
              className="border-2 border-foreground p-2 text-foreground focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
            />
            {showFieldError("commentemail")}
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <p className="sr-only">Your comment</p>
          <textarea
            {...register("commenttext")}
            placeholder="Your comment"
            rows="5"
            maxLength={1000}
            className="resize-y border-2 border-foreground p-2 text-foreground focus:outline-none focus:border-(--accent1) transition-colors duration-800 ease-in-out"
          />
          {showFieldError("commenttext")}
        </label>

        <BorderBlockBtn
          disabled={isPending || !ownerId}
          buttontxt={isPending ? "Sending..." : "Comment"}
          type="submit"
          className="w-full md:w-fit self-end"
        />
      </form>
      {state.message && (
        <p
          key={notificationKey}
          className={`mt-4 rounded p-3 ${
            state.success === true
              ? "timedMessageBox text-center bg-green-500 text-foreground"
              : "text-center bg-red-400 text-foreground"
          }`}
        >
          {state.message}
        </p>
      )}
    </section>
  );
};

export default CommentForm;
