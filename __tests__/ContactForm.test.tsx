import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ContactForm from "@/components/ContactForm";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

beforeEach(() => {
  mockPush.mockClear();
  localStorage.clear();
  // jsdom doesn't ship fetch; define it so jest.spyOn / mockResolvedValueOnce works
  global.fetch = jest.fn() as jest.MockedFunction<typeof fetch>;
});

// ── Validation (no network needed) ───────────────────────────────────

describe("ContactForm — validation", () => {
  it("shows required-field errors when form is submitted empty", () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.getByText("Name is required.")).toBeInTheDocument();
    expect(screen.getByText("Email is required.")).toBeInTheDocument();
    expect(screen.getByText("Message is required.")).toBeInTheDocument();
  });

  it("shows an invalid-email error for a malformed email address", () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "Alice" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "not-an-email" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Hello!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(
      screen.getByText("Please enter a valid email address.")
    ).toBeInTheDocument();
  });
});

// ── Auth redirect ─────────────────────────────────────────────────────

describe("ContactForm — auth redirect", () => {
  it("redirects to /login when no token is stored and form is submitted", async () => {
    render(<ContactForm />);

    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "Alice" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "alice@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Hello!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/login"));
  });
});

// ── API submission ────────────────────────────────────────────────────

describe("ContactForm — API submission", () => {
  function fillAndSubmit() {
    fireEvent.change(screen.getByLabelText(/name/i), {
      target: { value: "Alice" },
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "alice@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/message/i), {
      target: { value: "Hello, world!" },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
  }

  it("shows a success message after a valid submission with a stored token", async () => {
    localStorage.setItem("jwt_token", "fake-token");
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      status: 201,
      json: async () => ({ id: 1, title: "Contact: Alice" }),
    });

    render(<ContactForm />);
    fillAndSubmit();

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent("Message sent!")
    );
  });

  it("shows an API error message when the backend returns an error", async () => {
    localStorage.setItem("jwt_token", "fake-token");
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ detail: "Internal server error" }),
    });

    render(<ContactForm />);
    fillAndSubmit();

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Internal server error"
      )
    );
  });

  it("shows a fallback error when the network request fails", async () => {
    localStorage.setItem("jwt_token", "fake-token");
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error("Network error")
    );

    render(<ContactForm />);
    fillAndSubmit();

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Could not reach the server"
      )
    );
  });

  it("redirects to /login when the backend returns 401", async () => {
    localStorage.setItem("jwt_token", "expired-token");
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401,
      json: async () => ({ detail: "Unauthorized" }),
    });

    render(<ContactForm />);
    fillAndSubmit();

    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/login"));
  });

  it("disables the submit button while loading", async () => {
    localStorage.setItem("jwt_token", "fake-token");
    // Never resolves — keeps the form in loading state
    (global.fetch as jest.Mock).mockReturnValueOnce(new Promise(() => {}));

    render(<ContactForm />);
    fillAndSubmit();

    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: /sending/i })
      ).toBeDisabled()
    );
  });
});
