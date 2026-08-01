import { render, screen } from "@testing-library/react";
import LoginForm from "@/components/LoginForm";

describe("LoginForm", () => {
  it("should render login form", () => {
    render(<LoginForm />);

    expect(screen.getByText(/Connexion/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Mot de passe/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Se connecter/i })
    ).toBeInTheDocument();
  });
});