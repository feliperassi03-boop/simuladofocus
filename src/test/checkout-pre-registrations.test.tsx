import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CheckoutPreRegistrations, { formatAddress, formatCpf, formatPhone } from "@/components/admin/CheckoutPreRegistrations";

const mocks = vi.hoisted(() => ({ range: vi.fn() }));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      select: () => ({
        order: () => ({
          order: () => ({ range: mocks.range }),
        }),
      }),
    }),
  },
}));

const row = {
  id: "cadastro-1",
  buyer_name: "Aluno de Teste",
  buyer_email: "aluno@example.invalid",
  cpf: "52998224725",
  phone: "41992329831",
  address: {
    postalCode: "80620440",
    street: "Rua de Teste",
    number: "83",
    district: "Centro",
    city: "Curitiba",
    uf: "PR",
  },
  accepted_at: "2026-12-15T13:07:37.406+00:00",
};

function renderComponent() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={queryClient}><CheckoutPreRegistrations /></QueryClientProvider>);
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.range.mockResolvedValue({ data: [row], error: null, count: 1 });
});

afterEach(cleanup);

describe("cadastros antes do pagamento", () => {
  it("mostra ao administrador os dados pessoais e o endereço enviados pelo aluno", async () => {
    renderComponent();

    expect(await screen.findByText("Aluno de Teste")).toBeInTheDocument();
    expect(screen.getByText("aluno@example.invalid")).toBeInTheDocument();
    expect(screen.getByText("529.982.247-25")).toBeInTheDocument();
    expect(screen.getByText("(41) 99232-9831")).toBeInTheDocument();
    expect(screen.getByText("Rua de Teste, 83 — Centro, Curitiba/PR — CEP 80620-440")).toBeInTheDocument();
    expect(screen.getByText("Cadastros antes do pagamento (1)")).toBeInTheDocument();
    expect(mocks.range).toHaveBeenCalledWith(0, 24);
  });

  it("avisa quando a leitura falha em vez de mostrar uma lista vazia", async () => {
    mocks.range.mockResolvedValue({ data: null, error: new Error("falha"), count: null });
    renderComponent();

    expect(await screen.findByText("Não foi possível carregar os cadastros.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tentar novamente" })).toBeInTheDocument();
    expect(screen.queryByText("Nenhum cadastro ainda.")).not.toBeInTheDocument();
  });

  it("formata CPF, telefone fixo e endereço sem alterar seus valores", () => {
    expect(formatCpf(row.cpf)).toBe("529.982.247-25");
    expect(formatPhone("4132329831")).toBe("(41) 3232-9831");
    expect(formatAddress(row.address)).toBe("Rua de Teste, 83 — Centro, Curitiba/PR — CEP 80620-440");
  });
});
