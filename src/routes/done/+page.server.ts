import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import {db, EJSON} from '#lib/mongo_db.js'

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;
    console.log("user", user)
    if (!locals.user) {
		redirect(302, '/login');
	}
    
	const tasks = await db.collection("tasks").find({ user: locals.user.id, done: "true"}); //all tasks
    const categories = await db.collection("categories").find( { user: locals.user.id} );
    
    return {tasks:EJSON.serialize(await tasks.toArray()), categories:EJSON.serialize(await categories.toArray())};
};