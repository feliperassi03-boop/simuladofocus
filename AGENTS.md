# Project rules

- Video-content deletion uses in-app confirmation, verifies the deleted database row before removing media, and reports failures. Why: embedded previews may block native confirmation and failed deletes must not leave playable lessons with missing files.

- Existing exams use a shared bulk-add dialog that appends only missing question links after the highest saved order and filters second-phase banks by exam type. Why: fast selection must not replace content, duplicate questions, or mix banks.

- Pasted question processors normalize Unicode and legacy line separators before identifying blocks; multiple-choice parsing is isolated in a tested helper and never defaults an unidentified answer to A. Why: pasted mobile/document text must keep alternatives, answers and explanations separate without inventing a correct answer.

- Home-screen installation uses a manifest and logo-derived public icons only, without app-shell service workers or offline caching. Why: standalone launch should not introduce stale preview caches or promise offline access.

- Legal pages preserve the supplied wording in structured reading blocks and link the original immutable PDF assets; new uploads bump shared consent versions without rewriting past acceptance rows. Why: buyers can conserve the exact document and earlier legal evidence stays intact.

- No Asaas code, backend functions or secrets exist in the project; the only purchase entry point is `infinitepay-checkout-public`. Why: the owner removed the former provider entirely and it must not be reintroduced.

- New public registration runs in `infinitepay-checkout-public`, recording identity and consent in `checkout_pre_registrations` before returning the fixed store URL; it does not create a subscription or infer plan, price or method. Why: selections happen only in the external store and redirection is not payment proof.
- The admin subscriptions tab lists InfinitePay pre-registrations separately from subscriptions, with buyer identity and address but without payment status. Why: staff need the submitted data without treating a store redirect as a confirmed purchase.
- All checkout registration flows use the shared document-version and consent guard plus server-side acceptance recording before returning payment links; acceptance records are insert-only via the service role and admin-readable. Why: legal acknowledgements must persist independently of client state and payment success.

- TEA and TSA second-phase exams reuse the same three-part editor and runtime; the exam_type discriminator isolates question banks, lists, and links while preserving existing TEA records and ownership policies. Why: keep identical authoring behavior without duplicating logic or mixing content.
