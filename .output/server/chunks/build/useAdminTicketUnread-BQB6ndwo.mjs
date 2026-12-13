import { ref, watch, readonly } from 'vue';
import { bh as useState } from './server.mjs';

const useAdminTicketUnreadRevision = () => useState("admin-ticket-unread-revision", () => 0);
function useAdminTicketUnread(scope) {
  const count = ref(0);
  const revision = useAdminTicketUnreadRevision();
  let request;
  async function refresh() {
    scope.value;
    return;
  }
  function reset() {
    if (request) {
      clearTimeout(request.deadline);
      request.controller.abort();
    }
    request = void 0;
    count.value = 0;
  }
  watch(scope, () => {
    reset();
    void refresh();
  }, { flush: "sync" });
  watch(revision, () => {
    void refresh();
  });
  return readonly(count);
}

export { useAdminTicketUnread as a, useAdminTicketUnreadRevision as u };
//# sourceMappingURL=useAdminTicketUnread-BQB6ndwo.mjs.map
