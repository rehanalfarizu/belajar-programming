use proc_macro::TokenStream;
use quote::quote;
use syn::{DeriveInput, parse_macro_input};

#[proc_macro_derive(RecordName)]
pub fn derive_record_name(input: TokenStream) -> TokenStream {
    let input = parse_macro_input!(input as DeriveInput);
    let ty = input.ident;
    let (implement, generic, predicates) = input.generics.split_for_impl();
    quote! {
        impl #implement RecordName for #ty #generic #predicates {
            const NAME: &'static str = stringify!(#ty);
        }
    }
    .into()
}
