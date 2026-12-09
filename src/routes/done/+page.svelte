<script lang="ts">
    import { authClient } from '#lib/auth.client.ts';
    import Logout from "../../components/Logout.svelte";

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";
    import { passive } from "svelte/legacy";
    import { onMount } from 'svelte';

    const session = authClient.useSession();

    const data = $props();
    let tasks = $derived(data.tasks ?? []);
    tasks.sort((a: any, b: any) => b.date.getTime() - a.date.getTime());

</script>
{#if tasks.length == 0}
    <h2>You've done nothing. Lazy bum.</h2>
{:else}
<ul>
    {#each tasks as task} 
        {#if task.description.length < 300}
            <p>{task.description}</p>
        {:else}
            <p>{task.description.slice(0, 100) + "..."}</p>
        {/if}
            <p>All done!</p>     
    {/each}
</ul>
{/if}
<br>
<a href="/todos">Get back to works</a>
<br>
<Logout></Logout>