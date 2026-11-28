namespace $.$$ {

	$mol_test({

		async 'Отправка дописывает сообщение в конец и чистит черновик'( $ ) {

			const app = $bog_chatmvp_app.make({ $ })

			const ops = {
				run() {

					const land = $.$giper_baza_glob.land_grab([ [ null, $giper_baza_rank_post( 'just' ) ] ])
					app.chat = ()=> land.link().str

					app.draft( 'привет' )
					app.send()
					app.draft( 'как дела' )
					app.send()

					return { messages: app.messages(), draft: app.draft() }
				},
			}

			const result = await $mol_wire_async( ops ).run()

			$mol_assert_equal( result.messages, [ 'привет', 'как дела' ] )
			$mol_assert_equal( result.draft, '' )

		},

	})

}
