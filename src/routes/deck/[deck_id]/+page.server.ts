import { error } from '@sveltejs/kit'
import type { PageServerLoad } from './$types'
import {db, EJSON} from '#lib/mongo_db.js'

export const load: PageServerLoad = async ({params}) => {
    const {deck_id} = params
    const cards = await db.collection("cards").findOne(deck_id);
    return {decks:EJSON.serialize(await cards.toArray())};
};