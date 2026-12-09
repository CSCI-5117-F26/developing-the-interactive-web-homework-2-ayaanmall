import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad, Actions } from './$types';
import {db, EJSON} from '#lib/mongo_db.js'

export const load: PageServerLoad = async ({ locals }) => {
    const user = locals.user;
    console.log("user", user)
    if (!locals.user) {
		redirect(302, '/login');
	}
    
	const tasks = await db.collection("tasks").find({ user: locals.user.id, done: "false"}); //all tasks
    const categories = await db.collection("categories").find( { user: locals.user.id} );
    
    return {tasks:EJSON.serialize(await tasks.toArray()), categories:EJSON.serialize(await categories.toArray())};
};

export const actions = {
    mark_done: async ({ request, locals }) => {
        const data = await request.formData();
        const user_id = locals.user.id;

        //try {
        //    db.collection("tasks").updateOne(
        //        {_id: new ObjectId(formData.get('id')?.toString()), user: user_id},
        //        { $set: { description: formData.get('description')?.toString(), updatedAt: new Date() } }
        //    )
        //}
    },
} satisfies Actions;