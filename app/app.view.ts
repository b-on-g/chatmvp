namespace $.$$ {

	export class $bog_chatmvp_app extends $.$bog_chatmvp_app {

		@ $mol_mem
		override chat( next?: string ) {
			return this.$.$mol_state_arg.value( 'chat', next ) ?? ''
		}

		@ $mol_mem
		room() {
			const chat = this.chat()
			if( !chat ) return null
			return this.$.$giper_baza_glob.Land( new $giper_baza_link( chat ) ).Data( $bog_chatmvp_room )
		}

		messages() {
			return this.room()?.Messages()?.items() ?? []
		}

		override message_rows() {
			return this.messages().map( ( _, index )=> this.Message( index ) )
		}

		override message_text( index: number ) {
			return this.messages()[ index ] ?? ''
		}

		override foot() {
			return this.chat() ? super.foot() : [ this.Start() ]
		}

		@ $mol_action
		override start() {
			const land = this.$.$giper_baza_glob.land_grab([ [ null, $giper_baza_rank_post( 'just' ) ] ])
			this.chat( land.link().str )
			return null
		}

		@ $mol_action
		override send() {

			const text = this.draft().trim()
			if( !text ) return null

			const list = this.room()!.Messages( 'auto' )!
			list.items([ ...list.items(), text ])
			this.draft( '' )

			return null
		}

	}

}
