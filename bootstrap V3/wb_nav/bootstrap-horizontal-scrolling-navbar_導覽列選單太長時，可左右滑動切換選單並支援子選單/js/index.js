$(function(){
			$('.navbar').after('<div id="nav-menu" class="container"></div>');
			$('#nav-menu').append('<div class="collapse navbar-collapse"></div>');
			$('.navbar-collapse').append('<div class="scroll"></div>');
			$('.scroll').append($('.navbar-nav').clone(true));
			$('#nav-menu .scroll>ul>li>ul').hide();

			$('.navbar>div>.navbar-collapse').remove();
			
			$('.caret').click(function(){
				//alert($(this).parent().next().is(":hidden"));
				var visible = $(this).parent().next().is(":hidden");

				$('#nav-menu .scroll>ul>li>ul').hide();
				var total = $(this).parent().next().height();

				if($('#nav-menu .scroll').height()==50){
					$(this).parent().next().show();
					$('#nav-menu .scroll').css('height',total+80);
				}else{
					//$('#nav-menu').css('height',30);
					$('#nav-menu .scroll').css('height','auto');
				}
				if(visible == true){
					$(this).parent().next().show();
					$('#nav-menu .scroll').css('height',total+80);
				}
			});
		});