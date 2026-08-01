import { render, screen } from "@testing-library/react";
import RegisterForm from "@/components/RegisterForm";

describe("RegisterForm", () => {
  it("should render register form", () => {
    render(<RegisterForm />);

    expect(screen.getByText(/Inscription/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Nom complet/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Adresse email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Mot de passe/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Confirmation/i)).toBeInTheDocument();
  });
});