<script>
    import { authClient } from '#lib/auth.client.ts';

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";
    import { passive } from "svelte/legacy";

    const session = authClient.useSession();

    function logout() {
        authClient.signOut();
        goto(resolve("/"));
    }
</script>
<button>Log Out</button>