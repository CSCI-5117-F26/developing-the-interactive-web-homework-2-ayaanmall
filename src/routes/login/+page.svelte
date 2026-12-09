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

	let email = $state("")
    let pass = $state("")
    let remember = $state(true)

	async function login() {
		const res = await authClient.signIn.email({email, password:pass, rememberMe: remember} )
		console.log(res)
		if (res.data) {
			goto(resolve("/"))
		} else {
			toast.error(res.error.message ?? "Login Failed", { position: "top-center" })
		}
	}
</script>

<p>Email</p>
<input type="text" bind:value={email} placeholder="Your email">
<p>Password</p>
<input type="text" bind:value={pass} placeholder="Your password">
<p>Remember Me?</p>
<input type="checkbox" bind:checked={remember}>
<button onclick={login}>Sign in to Account</button>
<br>
<a href="/sign-up">No account? Sign up!</a>