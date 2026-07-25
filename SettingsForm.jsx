"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const passwordSection = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least 1 uppercase letter")
      .regex(/[0-9]/, "Must contain at least 1 number"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const settingsSchema = z
  .object({
    displayName: z
      .string()
      .min(3, "Must be at least 3 characters")
      .max(50, "Must be at most 50 characters"),
    email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  })
  .and(passwordSection);

async function submitUserSettings(payload) {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (payload.currentPassword !== "correct-password") {
    const error = new Error("Bad Request");
    error.status = 400;
    error.fields = {
      currentPassword: "Current password is incorrect",
    };
    throw error;
  }

  if (payload.email === "taken@example.com") {
    const error = new Error("Bad Request");
    error.status = 400;
    error.fields = {
      email: "This email is already in use",
    };
    throw error;
  }

  if (payload.displayName === "crash") {
    const error = new Error("Internal Server Error");
    error.status = 500;
    throw error;
  }

  return { ok: true };
}

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
      {message}
    </p>
  );
}

export default function UserSettingsForm() {
  const [globalError, setGlobalError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(settingsSchema),
    mode: "onChange",
    defaultValues: {
      displayName: "",
      email: "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    setGlobalError(null);
    setSuccessMessage(null);

    try {
      await submitUserSettings(values);
      setSuccessMessage("Your settings have been saved.");
      reset({
        ...values,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      if (error.status === 400 && error.fields) {
        Object.entries(error.fields).forEach(([field, message]) => {
          setError(field, { type: "server", message });
        });
        return;
      }

      setGlobalError(
        error.status === 500
          ? "Something went wrong on our end. Please try again in a moment."
          : "Unable to save your settings. Please try again."
      );
    }
  };

  const inputClass = (hasError) =>
    [
      "block w-full rounded-lg border bg-white px-3 py-2 text-sm text-gray-900 shadow-sm transition-colors",
      "placeholder:text-gray-400",
      "focus:outline-none focus:ring-2 focus:ring-offset-0",
      "dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500",
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-500/40 dark:border-red-500"
        : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500/40 dark:border-gray-700",
    ].join(" ");

  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950 sm:p-8">
      <div className="mb-6">
        <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Account settings
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Update your profile details and password.
        </p>
      </div>

      {globalError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
        >
          <span className="mt-0.5">⚠</span>
          <span>{globalError}</span>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="mb-6 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900/50 dark:bg-green-950/40 dark:text-green-300"
        >
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="displayName"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Display name
          </label>
          <input
            id="displayName"
            type="text"
            autoComplete="name"
            aria-invalid={errors.displayName ? "true" : "false"}
            aria-describedby={errors.displayName ? "displayName-error" : undefined}
            className={inputClass(errors.displayName)}
            {...register("displayName")}
          />
          <FieldError id="displayName-error" message={errors.displayName?.message} />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Email address
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass(errors.email)}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>

        <hr className="border-gray-200 dark:border-gray-800" />

        <div>
          <label
            htmlFor="currentPassword"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Current password
          </label>
          <input
            id="currentPassword"
            type="password"
            autoComplete="current-password"
            aria-invalid={errors.currentPassword ? "true" : "false"}
            aria-describedby={errors.currentPassword ? "currentPassword-error" : undefined}
            className={inputClass(errors.currentPassword)}
            {...register("currentPassword")}
          />
          <FieldError
            id="currentPassword-error"
            message={errors.currentPassword?.message}
          />
        </div>

        <div>
          <label
            htmlFor="newPassword"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            New password
          </label>
          <input
            id="newPassword"
            type="password"
            autoComplete="new-password"
            aria-invalid={errors.newPassword ? "true" : "false"}
            aria-describedby={errors.newPassword ? "newPassword-error" : undefined}
            className={inputClass(errors.newPassword)}
            {...register("newPassword")}
          />
          <FieldError id="newPassword-error" message={errors.newPassword?.message} />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Confirm new password
          </label>
          <input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            aria-invalid={errors.confirmPassword ? "true" : "false"}
            aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
            className={inputClass(errors.confirmPassword)}
            {...register("confirmPassword")}
          />
          <FieldError
            id="confirmPassword-error"
            message={errors.confirmPassword?.message}
          />
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-gray-950"
          >
            {isSubmitting && <Spinner />}
            {isSubmitting ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
