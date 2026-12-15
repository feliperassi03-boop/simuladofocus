import { useInfiniteQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const PAGE_SIZE = 25;

type Address = {
  postalCode: string;
  street: string;
  number: string;
  district: string;
  city: string;
  uf: string;
};

type PreRegistration = {
  id: string;
  buyer_name: string;
  buyer_email: string;
  cpf: string;
  phone: string;
  address: Address;
  accepted_at: string;
};

export const formatCpf = (value: string) =>
  value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");

export const formatPhone = (value: string) =>
  value.length === 11
    ? value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
    : value.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");

export const formatAddress = (address: Address) => {
  const cep = address.postalCode.replace(/(\d{5})(\d{3})/, "$1-$2");
  return `${address.street}, ${address.number} — ${address.district}, ${address.city}/${address.uf} — CEP ${cep}`;
};

export default function CheckoutPreRegistrations() {
  const {
    data,
    isPending,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["checkout-pre-registrations"],
    initialPageParam: 0,
    queryFn: async ({ pageParam }) => {
      const { data, error, count } = await supabase
        .from("checkout_pre_registrations")
        .select("id, buyer_name, buyer_email, cpf, phone, address, accepted_at", { count: "exact" })
        .order("accepted_at", { ascending: false })
        .order("id", { ascending: false })
        .range(pageParam, pageParam + PAGE_SIZE - 1);
      if (error) throw error;
      return { rows: (data || []) as unknown as PreRegistration[], count: count || 0 };
    },
    getNextPageParam: (lastPage, pages) => {
      const loaded = pages.reduce((total, page) => total + page.rows.length, 0);
      return loaded < lastPage.count ? loaded : undefined;
    },
  });

  const rows = data?.pages.flatMap((page) => page.rows) || [];
  const total = data?.pages[0]?.count || 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-display">Cadastros antes do pagamento ({total})</CardTitle>
        <CardDescription>
          Dados enviados antes da ida à loja InfinitePay. O cadastro não confirma pagamento nem libera acesso.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isPending && <p className="text-sm text-muted-foreground">Carregando cadastros...</p>}
        {isError && (
          <div className="space-y-3">
            <p className="text-sm text-destructive">Não foi possível carregar os cadastros.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>Tentar novamente</Button>
          </div>
        )}
        {!isPending && !isError && (
          <>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Aluno</TableHead>
                    <TableHead>CPF</TableHead>
                    <TableHead>Celular</TableHead>
                    <TableHead>Endereço</TableHead>
                    <TableHead>Cadastrado em</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-muted-foreground">Nenhum cadastro ainda.</TableCell></TableRow>
                  )}
                  {rows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <div className="min-w-44 font-medium">{row.buyer_name}</div>
                        <div className="min-w-44 break-all text-xs text-muted-foreground">{row.buyer_email}</div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap">{formatCpf(row.cpf)}</TableCell>
                      <TableCell className="whitespace-nowrap">{formatPhone(row.phone)}</TableCell>
                      <TableCell><div className="min-w-64 max-w-md break-words">{formatAddress(row.address)}</div></TableCell>
                      <TableCell className="whitespace-nowrap">
                        {new Date(row.accepted_at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            {hasNextPage && (
              <Button variant="outline" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
                {isFetchingNextPage ? "Carregando..." : "Carregar mais cadastros"}
              </Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
