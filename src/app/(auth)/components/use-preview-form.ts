"use client";

import { useState } from "react";
import { useForm, type FieldValues } from "react-hook-form";

export function usePreviewForm<T extends FieldValues>(
  onValid?: (values: T) => void,
) {
  const [preview, setPreview] = useState(false);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isReady },
  } = useForm<T>();
  const submit = handleSubmit((values) => {
    reset();
    if (onValid) onValid(values);
    else setPreview(true);
  });
  return {
    register,
    errors,
    preview,
    isReady,
    submit,
    clearPreview: () => setPreview(false),
  };
}
