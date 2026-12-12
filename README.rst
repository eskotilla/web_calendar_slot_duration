======================
Calendar slot duration
======================

.. |badge1| image:: https://img.shields.io/badge/maturity-Production%2FStable-green.png
    :target: https://odoo-community.org/page/development-status
    :alt: Production/Stable
.. |badge2| image:: https://img.shields.io/badge/license-LGPL--3-blue.png
    :target: http://www.gnu.org/licenses/lgpl-3.0-standalone.html
    :alt: License: LGPL-3
.. |badge3| image:: https://img.shields.io/badge/github-OCA%2Fweb-lightgray.png?logo=github
    :target: https://github.com/OCA/web/tree/19.0/web_calendar_slot_duration
    :alt: OCA/web
.. |badge4| image:: https://img.shields.io/badge/20.0%20port-eskotilla-blue.png
    :target: https://github.com/eskotilla/web_calendar_slot_duration
    :alt: 20.0 port at eskotilla/web_calendar_slot_duration

|badge1| |badge2| |badge3| |badge4|

.. note::

   This repository holds the **20.0 port** of ``web_calendar_slot_duration``. Its upstream is
   `OCA/web <https://github.com/OCA/web>`__, where the module is
   published up to Odoo 19.0. Authorship, credits
   and the LGPL-3 license stay with their owners: bugs of this port are
   tracked here, upstream bugs in the OCA project.

This module extends the functionality of backend calendars to support
custom slot durations and to allow you to provide more specific UX
regarding event duration and snapping.

**Table of contents**

.. contents::
   :local:

Configuration
=============

This documentation is for developers.

If you want to configure your calendar view's snap duration, make sure
that your window action includes a context similar to this (example is
the default value):

::

   {"calendar_slot_duration": "00:30:00"}

It can be added in actions defined on python or as
``ir.actions.act_window`` records.

|edit action settings|

|result|

.. |edit action settings| image:: https://raw.githubusercontent.com/eskotilla/web_calendar_slot_duration/main/static/description/edit_action.png
.. |result| image:: https://raw.githubusercontent.com/eskotilla/web_calendar_slot_duration/main/static/description/calendar_result.png

Usage
=====

To use this module, you need to install some other addon that uses it,
as it doesn't provide any end-user functionality.

As demo data, this module modifies the "Scheduled Actions" calendar to
have slots of 10 minutes as feature demonstration.

Known issues / Roadmap
======================

- Drop module if/when https://github.com/odoo/odoo/pull/66739 is merged.

Bug Tracker
===========

Bugs of this 20.0 port are tracked on
`GitHub Issues <https://github.com/eskotilla/web_calendar_slot_duration/issues>`_. Bugs of the
upstream module belong to `OCA/web <https://github.com/OCA/web/issues>`__,
which does not publish a 20.0 branch.

Credits
=======

Authors
-------

* Tecnativa

Contributors
------------

- `Tecnativa <https://www.tecnativa.com>`__:

  - Jairo Llopis
  - Stefan Ungureanu

Maintainers
-----------

This module comes from the `OCA/web <https://github.com/OCA/web>`__
project, whose maintainers of the module are:

.. |maintainer-Yajo| image:: https://github.com/Yajo.png?size=40px
    :target: https://github.com/Yajo
    :alt: Yajo

|maintainer-Yajo|

The 20.0 port hosted in this repository is maintained by
`Altha Studio <https://www.althastudio.com>`__.
