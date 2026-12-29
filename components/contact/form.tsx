"use client"

import { useState, type FormEvent } from "react"

import { BookStrategyButton } from "@/components/cta/book-strategy-button"
import { fluid, fluidText } from "@/lib/fluid"

const fieldClass =
  "w-full rounded-[10px] border border-solid border-[#efe9dc] bg-[#fffffe] text-[#202020] outline-none placeholder:text-[#ccc] focus-visible:border-[#489832]"

function Field({
  id,
  label,
  type = "text",
  autoComplete,
  placeholder,
  required = true,
}: {
  id: string
  label: string
  type?: string
  autoComplete?: string
  placeholder: string
  required?: boolean
}) {
  return (
    <label className="flex w-full min-w-0 flex-col" style={{ gap: 4 }}>
      <span className="text-[#505050]" style={fluidText(18, 22, 22, 28)}>
        {label}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
        className={fieldClass}
        style={{
          ...fluidText(18, 20, 20, 24),
          height: fluid(40, 50),
          paddingInline: 16,
        }}
      />
    </label>
  )
}

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  )
  const [error, setError] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    setStatus("sending")
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(form),
      })
      const payload = (await response.json().catch(() => null)) as {
        error?: string
      } | null

      if (!response.ok) {
        setError(
          payload?.error ??
            "We couldn't send your message. Please try again or email info@pinnacleresidency.com."
        )
        setStatus("error")
        return
      }

      setStatus("sent")
      form.reset()
    } catch {
      setError(
        "We couldn't send your message. Please try again or email info@pinnacleresidency.com."
      )
      setStatus("error")
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col overflow-hidden rounded-[20px] border border-solid border-[#e4e2dd] bg-white lg:rounded-[24px]"
      style={{
        paddingInline: fluid(20, 56),
        paddingTop: fluid(40, 60),
        paddingBottom: fluid(40, 66),
        gap: fluid(20, 40),
      }}
    >
      <div
        className="grid w-full grid-cols-1 lg:grid-cols-3"
        style={{ gap: fluid(20, 40) }}
      >
        <Field
          id="name"
          label="Name*"
          autoComplete="name"
          placeholder="Your full name"
        />
        <Field
          id="email"
          label="Email address*"
          type="email"
          autoComplete="email"
          placeholder="doe@example.com"
        />
        <Field
          id="phone"
          label="Mobile number*"
          type="tel"
          autoComplete="tel"
          placeholder="(123) 456-7890"
        />
        <label
          className="flex w-full min-w-0 flex-col lg:col-span-3"
          style={{ gap: 4 }}
        >
          <span className="text-[#505050]" style={fluidText(18, 22, 22, 28)}>
            Your message*
          </span>
          <textarea
            id="message"
            name="message"
            required
            placeholder="Type your message here"
            className={`${fieldClass} resize-none`}
            style={{
              ...fluidText(18, 20, 20, 24),
              height: fluid(150, 200),
              paddingInline: 16,
              paddingTop: fluid(16, 24),
              paddingBottom: 16,
            }}
          />
        </label>
      </div>

      <div className="flex flex-col" style={{ gap: 12 }}>
        <BookStrategyButton
          type="submit"
          disabled={status === "sending" || status === "sent"}
        >
          {status === "sending"
            ? "Sending…"
            : status === "sent"
              ? "Message sent"
              : "Send message"}
        </BookStrategyButton>
        {error ? (
          <p
            className="text-[#202020]"
            role="alert"
            style={fluidText(16, 16, 22, 22)}
          >
            {error}
          </p>
        ) : null}
      </div>
    </form>
  )
}
