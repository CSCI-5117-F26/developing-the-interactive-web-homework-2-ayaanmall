<script lang="ts">
    import { authClient } from '#lib/auth.client.ts';
    import Logout from "../../../components/Logout.svelte";

	import { goto } from "$app/navigation";
	import { resolve } from "$app/paths";
    import { passive } from "svelte/legacy";
    import { onMount } from 'svelte';
    import { defineParams } from '@sveltejs/kit/params';

    const session = authClient.useSession();

    const data = $props();
    let tasks = $derived(data.tasks ?? []);
    
    console.log(tasks);

    let description = $state(tasks.description);

    function task_complete() {
        fetch("/api/finishtask", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify({id: "id"})
        });
    }

    function update_task() {
        fetch("/api/updatetask", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify({description: description, id: "id"})
        });
    }
</script>

<input type="text" bind:value={description}>
<button onclick={update_task}>Update decription</button>
<br>
<button onclick={task_complete}>Mark Complete</button>

<br>
<a href="/done">Admire your completed tasks</a>
<br>
<Logout></Logout>