import Nat "mo:core/Nat";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type ContactForm = {
    id : Nat;
    name : Text;
    phone : Text;
    email : Text;
    country : Text;
    subject : Text;
    message : Text;
    timestamp : Int;
  };

  module ContactForm {
    public func compare(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Nat.compare(form1.id, form2.id);
    };
  };

  let contactForms = Map.empty<Nat, ContactForm>();
  var nextId = 1;

  public shared ({ caller }) func addContactForm(name : Text, phone : Text, email : Text, country : Text, subject : Text, message : Text) : async () {
    let contactForm : ContactForm = {
      id = nextId;
      name;
      phone;
      email;
      country;
      subject;
      message;
      timestamp = Time.now();
    };
    contactForms.add(nextId, contactForm);
    nextId += 1;
  };

  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    contactForms.values().toArray().sort();
  };

  public query ({ caller }) func getContactFormById(id : Nat) : async ContactForm {
    switch (contactForms.get(id)) {
      case (null) { Runtime.trap("Contact form entry does not exist") };
      case (?contactForm) { contactForm };
    };
  };
};
