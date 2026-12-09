<script lang="ts">
	import { authClient } from '#lib/auth.client.ts';

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";
	import { toast } from "svelte-sonner";

	const session = authClient.useSession();

	if ($session.data) {
		// not for logged in people!
		goto(resolve("/"))
  	}

	let name = $state("")
	let email = $state("")
    let pass1 = $state("")
    let pass2 = $state("")

	async function signup() {
		if (pass1 == pass2) {
			const {data, error} = await authClient.signUp.email({name, email, password:pass1})
			if (data) {
				goto(resolve("/"))
			} else {
				toast.error(error.message ?? "Account Creation Failed", { position: "top-center" })
			}
		} else {
			toast.error("passwords do not match", { position: "top-center" })
		}
	}
</script>

<p>Name</p>
<input type="text" bind:value={name} placeholder="John Smith">
<p>email</p>
<input type="text" bind:value={email} placeholder="jsmith@umn.edu">
<p>Password</p>
<input type="text" bind:value={pass1} placeholder="Something Strong">
<p>Confirm Password</p>
<input type="text" bind:value={pass2} placeholder="Same password as above">
<button onclick={signup}>Create Account</button>
<a href="login">Already have an account? Login!</a>