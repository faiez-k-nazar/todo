import { createSlice, nanoid, createSelector } from '@reduxjs/toolkit'

const initialState = {
	items: []
}

const todosSlice = createSlice({
	name: 'todos',
	initialState,
	reducers: {
		addTodo: {
			reducer(state, action) {
				state.items.push(action.payload)
			},
			prepare({ text, category }) {
				return {
					payload: {
						id: Number(nanoid(8).replace(/\D/g, '').slice(0, 8)) || Date.now(),
						text,
						category,
						completed: false
					}
				}
			}
		},
		toggleTodo(state, action) {
			const id = action.payload
			const todo = state.items.find(t => t.id === id)
			if (todo) todo.completed = !todo.completed
		},
		deleteTodo(state, action) {
			const id = action.payload
			state.items = state.items.filter(t => t.id !== id)
		}
	}
})

export const { addTodo, toggleTodo, deleteTodo } = todosSlice.actions

export default todosSlice.reducer

// Selectors
export const selectTodos = state => state.todos.items

export const selectCounts = createSelector([selectTodos], items => {
	const completed = items.filter(t => t.completed).length
	const pending = items.length - completed
	return { completed, pending, total: items.length }
})

export const selectGroupedByCategory = createSelector([selectTodos], items => {
	const groups = {}
	for (const t of items) {
		const key = t.category || 'Uncategorized'
		if (!groups[key]) groups[key] = []
		groups[key].push(t)
	}
	return groups
})


