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

    let categories = $derived(data.categories ?? []);

    let category = $state("");
    let new_category = $state("");

    let new_task = $state("");

    function delete_category() {
        fetch("/api/category", {
            method: "DELETE",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify({category: category})
        });
        category = "";
    }

    function create_category()  {
        fetch("/api/category", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify({category: category})
        });
    }

    function task_complete(id: any) {
        fetch("/api/finishtask", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify({id: id})
        });
    }

    function create_new_task() {
        fetch("/api/finishtask", {
            method: "PUT",
            "headers": {"content-type":"application/json"},
            "body": JSON.stringify({description: new_task})
        });
    }
</script>
<input type="text" bind:value={new_task}>
<button onclick={create_new_task}>Create new task</button>
{#if category == ""}
    <h1>All todo items</h1>
{:else}
    <h1>{category} todo items</h1>
    <button type="button" onclick={delete_category}>Delete Category</button>
{/if}
<label>Select Category:</label>
<select id="category-select" bind:value={category}>
    <option value="">All</option>
    {#each categories as cat}
        <option value={cat.title}>{cat.title}</option>
    {/each}
</select>
{#if tasks.length == 0}
    <h2>You did all your tasks (Good job!)</h2>
{:else}
<ul>
    {#each tasks as task} 
        {#if category == "" || task.category == category}
            <a href="/todos/{task._id['$oid']}">
                {#if task.description.length < 300}
                    <p>{task.description}</p>
                {:else}
                    <p>{task.description.slice(0, 100) + "..."}</p>
                {/if}
            </a>
            <form method="POST" action="?/mark_done">
                <input type="hidden" id="task_id" name="task_id" value={task._id}>
                <button onclick={() => task_complete(task._id)}>Complete task</button>
            </form>
        {/if}        
    {/each}
</ul>
{/if}
<input type="text" bind:value={new_category} placeholder="new category">
<button type="button" onclick={create_category}>Create new category</button>
<br>
<a href="/done">Admire your completed tasks</a>
<br>
<Logout></Logout>