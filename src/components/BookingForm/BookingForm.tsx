"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { createBooking } from "@/lib/api";
import type { BookingData } from "@/types/camper";
import css from "./BookingForm.module.css";

const schema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Name is too short.")
    .required("Please enter your name."),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email.")
    .required("Please enter your email."),
});

const initialValues: BookingData = { name: "", email: "" };

export default function BookingForm({ camperId }: { camperId: string }) {
  return (
    <div className={css.card}>
      <h2 className={css.title}>Book your campervan now</h2>
      <p className={css.text}>
        Stay connected! We are always ready to help you.
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={schema}
        onSubmit={async (values, { resetForm }) => {
          try {
            const res = await createBooking(camperId, {
              name: values.name.trim(),
              email: values.email.trim(),
            });
            toast.success(res.message);
            resetForm();
          } catch {
            toast.error("Something went wrong. Please try again.");
          }
        }}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className={css.form} noValidate>
            <div className={css.field}>
              <Field
                name="name"
                type="text"
                placeholder="Name*"
                aria-label="Name"
                className={
                  errors.name && touched.name
                    ? `${css.input} ${css.invalid}`
                    : css.input
                }
              />
              <ErrorMessage name="name" component="p" className={css.error} />
            </div>

            <div className={css.field}>
              <Field
                name="email"
                type="email"
                placeholder="Email*"
                aria-label="Email"
                className={
                  errors.email && touched.email
                    ? `${css.input} ${css.invalid}`
                    : css.input
                }
              />
              <ErrorMessage name="email" component="p" className={css.error} />
            </div>

            <button
              type="submit"
              className={css.button}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
