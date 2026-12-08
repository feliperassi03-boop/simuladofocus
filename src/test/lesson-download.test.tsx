import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LessonDownloadButton from "@/components/LessonDownloadButton";

const mocks = vi.hoisted(() => ({
  isAdmin: false,
  createSignedUrl: vi.fn(),
  toast: vi.fn(),
}));

vi.mock("@/contexts/AuthContext", () => ({ useAuth: () => ({ isAdmin: mocks.isAdmin }) }));
vi.mock("@/hooks/use-toast", () => ({ useToast: () => ({ toast: mocks.toast }) }));
vi.mock("@/integrations/supabase/client", () => ({
  supabase: { storage: { from: () => ({ createSignedUrl: mocks.createSignedUrl }) } },
}));

beforeEach(() => {
  vi.clearAllMocks();
  mocks.isAdmin = false;
  mocks.createSignedUrl.mockResolvedValue({ data: { signedUrl: "https://files.example/aula.mp4?download=1" }, error: null });
});
afterEach(cleanup);

describe("lesson download permission", () => {
  it("does not show the download option to students", () => {
    const { container } = render(<LessonDownloadButton videoPath="videos/aula.mp4" title="Aula de teste" />);
    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByRole("button", { name: "Baixar videoaula" })).not.toBeInTheDocument();
  });

  it("shows the download option to admins", () => {
    mocks.isAdmin = true;
    render(<LessonDownloadButton videoPath="videos/aula.mp4" title="Aula de teste" />);
    expect(screen.getByRole("button", { name: "Baixar videoaula" })).toBeInTheDocument();
  });

  it("keeps the admin icon-only action inaccessible to students", () => {
    const { container, rerender } = render(<LessonDownloadButton videoPath="videos/aula.mp4" title="Aula de teste" iconOnly />);
    expect(container).toBeEmptyDOMElement();

    mocks.isAdmin = true;
    rerender(<LessonDownloadButton videoPath="videos/aula.mp4" title="Aula de teste" iconOnly />);
    expect(screen.getByRole("button", { name: "Baixar videoaula Aula de teste" })).toBeInTheDocument();
  });

  it("requests a short-lived URL that downloads the lesson with its title", async () => {
    mocks.isAdmin = true;
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    render(<LessonDownloadButton videoPath="videos/aula.mp4" title="Aula de teste" />);
    fireEvent.click(screen.getByRole("button", { name: "Baixar videoaula" }));

    await waitFor(() => expect(mocks.createSignedUrl).toHaveBeenCalledWith(
      "videos/aula.mp4",
      60,
      { download: "Aula de teste.mp4" },
    ));
    expect(click).toHaveBeenCalledOnce();
    click.mockRestore();
  });
});
