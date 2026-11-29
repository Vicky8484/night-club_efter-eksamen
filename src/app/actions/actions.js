"use server";

import {revalidatePath} from "next/cache";
import {Comment} from "@/app/components/(forms)/schema/commentSchema";
import {SubscribeSchema} from "@/app/components/(forms)/schema/subscribeSchema";
import * as z from "zod";

// server action for at indsende kommentarer

const postComment = async (prevState, formData) => {
  const eventId = formData.get("eventId");
  const ownerId = formData.get("ownerId");

  try {
    const {
      commentname: commentName,
      commentemail: commentEmail,
      commenttext: commentText,
    } = Comment.parse({
      commentname: formData.get("commentname"),
      commentemail: formData.get("commentemail"),
      commenttext: formData.get("commenttext"),
    });

    const response = await fetch(
      "https://night-club-api-2026-1nvc.onrender.com/comments",
      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          eventId: Number(eventId),
          ownerId,
          name: commentName,
          content: commentText,
          date: new Date().toISOString(),
        }),
      },
    );

    if (!response.ok) throw new Error(`Response status: ${response.status}`);

    revalidatePath(`/eventpage/${eventId}`);

    return {
      success: true,
      message: "The comment was sent",
      fieldErrors: {},
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        message: "",
        fieldErrors: z.flattenError(error).fieldErrors,
      };
    }
    return {success: false, message: "There was an error", fieldErrors: {}};
  }
};

// sever action for at slette kommentarer

export async function deleteComment(commentId, eventId, ownerId) {
  try {
    const commentResponse = await fetch(
      `https://night-club-api-2026-1nvc.onrender.com/comments/${commentId}`,
    );

    if (!commentResponse.ok) {
      throw new Error("Comment not found");
    }

    const comment = await commentResponse.json();

    if (comment.ownerId !== ownerId) {
      return {
        success: false,
        message: "You cannot delete this comment",
      };
    }

    const response = await fetch(
      `https://night-club-api-2026-1nvc.onrender.com/comments/${commentId}`,
      {method: "DELETE"},
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    revalidatePath(`/eventpage/${eventId}`);

    return {success: true};
  } catch (error) {
    return {
      success: false,
      message: "The comment could not be deleted",
    };
  }
}

// server action for at indsende email til nyhedsbrev

export async function postSubscribe(prevState, formData) {
  const result = SubscribeSchema.safeParse({
    email: formData.get("email"),
  });

  if (!result.success) {
    return {
      success: false,
      message: "",
      fieldErrors: result.error.flatten().fieldErrors,
    };
  }

  const response = await fetch(
    "https://night-club-api-2026-1nvc.onrender.com/newsletters",
    {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(result.data),
    },
  );

  if (!response.ok) {
    const data = await response.json();

    if (
      response.status === 409 ||
      data.error?.code === "EMAIL_ALREADY_SUBSCRIBED"
    ) {
      return {
        success: false,
        message: "You have already submitted this email",
        fieldErrors: {},
      };
    }

    return {
      success: false,
      message:
        data.error?.details?.[0]?.message ??
        data.error?.message ??
        "Could not subscribe",
      fieldErrors: {},
    };
  }

  return {
    success: true,
    message: "Thanks for subscribing!",
    fieldErrors: {},
  };
}
export default postComment;
