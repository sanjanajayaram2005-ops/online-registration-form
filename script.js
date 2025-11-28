$(function(){
  // AJAX submit to PHP endpoint
  $('#regForm').on('submit', function(e){
    e.preventDefault();
    var $btn = $('#submitBtn').prop('disabled', true).text('Submitting...');
    var form = $(this);
    $.ajax({
      url: form.attr('action'),
      method: form.attr('method'),
      data: form.serialize(),
      dataType: 'html',
      success: function(response){
        // server returns fully formatted HTML - show inside result container
        $('#result').html(response);
      },
      error: function(xhr, status, err){
        $('#result').html('<div class="preview-card"><strong>Submission failed.</strong><div class="small">Server error or PHP not available. Showing client-side preview below.</div></div>');
        // fallback: show client-side preview
        showClientPreview();
      },
      complete: function(){
        $btn.prop('disabled', false).text('Submit (server)');
      }
    });
  });

  // client-side preview button
  $('#clientShowBtn').on('click', function(){
    showClientPreview();
  });

  function showClientPreview(){
    var data = {
      fullname: $('[name=fullname]').val(),
      email: $('[name=email]').val(),
      phone: $('[name=phone]').val(),
      dob: $('[name=dob]').val(),
      address: $('[name=address]').val(),
      course: $('[name=course]').val(),
      comments: $('[name=comments]').val()
    };
    var html = buildPreviewHtml(data);
    $('#result').html(html);
  }

  function buildPreviewHtml(d){
    var rows = '';
    function r(label, val){ return '<div class="preview-row"><div><strong>'+label+'</strong></div><div class="small">'+(val?escapeHtml(val):'<em>—</em>')+'</div></div>'; }
    rows += r('Full name', d.fullname);
    rows += r('Email', d.email);
    rows += r('Phone', d.phone);
    rows += r('Date of birth', d.dob);
    rows += r('Address', d.address);
    rows += r('Course', d.course);
    rows += r('Comments', d.comments);
    return '<div class="preview-card"><h3>Application preview</h3>'+rows+'</div>';
  }

  // basic client-side escaping
  function escapeHtml(s){ if(!s) return ''; return $('<div>').text(s).html(); }
});
